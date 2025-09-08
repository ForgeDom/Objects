let events = [
    {name: "Space Trip", date:"2025-10-01", attenders: 150},
    {name : "Music Festival", date:"2025-08-15", attenders: 300},
    {name: "Art Exhibition", date:"2025-11-20", attenders: 80},
    {name: "Tech Conference", date:"2025-12-05", attenders: 500}    
];

// 1

const filteredEvents = events.filter(event => {
    const lowerName = event.name.toLowerCase();
    return lowerName.includes("a") || lowerName.includes("e");
});
console.log(filteredEvents);

// 2

let eventsWithDates = events.map(event => ({
    ...event,
    date: new Date(event.date)}));

const sortedEventsFurther = [...eventsWithDates].sort((a, b) => { return b.date - a.date; });
const sortedEventClosest = [...eventsWithDates].sort((a, b) => { return a.date - b.date;});

console.log("Events sorted by furthest date:", sortedEventsFurther);
console.log("Events sorted by closest date:", sortedEventClosest);

// 3

let avgAttenders = Math.round(events.reduce((sum, event) => sum + event.attenders, 0) / events.length);
const filteredAvgAttenders = events.filter(event => event.attenders > avgAttenders);
const sortedByAttenders = [...filteredAvgAttenders].sort((a, b) => { return b.attenders - a.attenders; });
console.log("Sorted Average attenders:", sortedByAttenders);

// 4

const maxAttenders = Math.max(...events.map(event => event.attenders));
const eventWithMaxAttenders = events.find(event => event.attenders === maxAttenders);
console.log("Event with maximum attenders:", eventWithMaxAttenders);

const minAttenders = Math.min(...events.map(event => event.attenders));
const eventWithMinAttenders = events.find(event => event.attenders === minAttenders);
console.log("Event with minimum attenders:", eventWithMinAttenders);

// 5
events.forEach(event => {
    const formatedDates = event.date.split("-").reverse().join(".");
    console.log(`Конференція відбудеться ${formatedDates}, кількість учасників: ${event.attenders}`);
});

// 6

let today = new Date();
let totalFutureAttenders = events.filter(event => new Date(event.date) > today)
    .reduce((sum, event) => sum + event.attenders, 0);
console.log("Total attenders for future events:", totalFutureAttenders);