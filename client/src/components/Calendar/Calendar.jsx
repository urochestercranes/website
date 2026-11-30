import {useState, useEffect} from "react";

import CalendarDisplay from "./CalendarDisplay"

function Calendar({content}) {
    const today = new Date();
    const [month, setMonth] = useState(today.getMonth());
    const [year, setYear] = useState(today.getFullYear());

    const updateMonth = (direction) => {
        let newMonth = month + direction;
        let newYear = year;
        if (newMonth < 0){
            newYear = year - 1;
            newMonth = 11;
        }
        if (newMonth > 11){
            newYear = year + 1;
            newMonth = 0;
        }
        setMonth(newMonth);
        setYear(newYear);
    }

    useEffect(() => {
        console.log(month);
        console.log(year);
    }, [month, year])

    const events = content.items;

    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

    return(
        <div className="calendar-container">
            <h2>{months[month]} {year} {content.title}</h2>
            <CalendarDisplay month={month} year={year} events={events}></CalendarDisplay>
            <div className="gallery-button-row">
                <button className="button-left" onClick={() => updateMonth(-1)} aria-label="Scroll left">&#8592;</button>
                <button className="button-right" onClick={() => updateMonth(1)} aria-label="Scroll right">&#8594;</button>
            </div>
        </div>
    )
}

export default Calendar;