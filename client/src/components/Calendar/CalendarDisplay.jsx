import {useMemo, useState} from 'react';

import CalendarEventPopup from "./CalendarEventPopup"

import "./Calendar.css";

function CalendarDisplay({month, year, events}) {
    const [popupEvent, setPopupEvent] = useState(null);

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [
        ...Array(firstDay).fill(null),
        ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];

    const trailing = (7 - (days.length % 7)) % 7;

    const cells = [...days, ...Array(trailing).fill(null)];

    const list = useMemo(() => {
        const result = [];

        cells.forEach((cell) => {
            // Padding cells before the 1st of the month have no event
            if (cell === null) {
                result.push({ cell });
                return;
            }

            const event = events.find((e) => {
                const d = new Date(e.date);
                return (
                    d.getUTCFullYear() === year &&
                    d.getUTCMonth() === month &&
                    d.getUTCDate() === cell
                );
            });

            result.push(event ? { cell, event } : { cell });
        });

        return result;
    }, [month, year, events]);

    return(
        <div className="calendar-display">
            {list.map((item, index) => {
                return(
                    <div className="calendar-day">
                        {item.cell && <div className="calendar-day-number">{item.cell}</div>}
                        {item.event && <div className="calendar-day-event" onClick={() => setPopupEvent(item.event)}>{item.event.title}</div>}
                    </div>
                )
            })}
        {popupEvent && <CalendarEventPopup event={popupEvent} onClose={() => setPopupEvent(null)}></CalendarEventPopup>}
        </div>
    )
}

export default CalendarDisplay;