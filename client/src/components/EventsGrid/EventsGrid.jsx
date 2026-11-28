import EventRow from "./EventRow"

function EventsGrid({ content }) {
    const rows = []
    const columns = 3;
    for (let i = 0; i < content.items.length; i += columns) {
        rows.push(content.items.slice(i, i + columns));
    }

    return (
        <div className="events-grid">
            <h2>{content.title}</h2>
            {rows.map((row, index) => (
                <EventRow content={row} columns={columns}/>
            ))}
        </div>
    )

}

export default EventsGrid;