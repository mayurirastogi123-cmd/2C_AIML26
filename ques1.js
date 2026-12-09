// Create a custom EventEmitter using the events module.
// Perform the following operations:
// 1. Create an event named studentPresent.
// 2. Accept student name, roll number, and subject as input.
// 3. When the event is triggered, display the student's attendance details.
// 4. Create another event named studentAbsent.
// 5. Display an appropriate absent notification.
// 6. Create a third event named attendanceSummary to display the total number of present and absent students.

const EventEmitter = require('events');
const event = new EventEmitter();
let present = 0;
let absent = 0;
event.on('studentPresent', (name, roll, subject) => {
    console.log("Student Present");
    console.log("Name:", name);
    console.log("Roll Number:", roll);
    console.log("Subject:", subject);
    present++;
});
event.on('studentAbsent', (name) => {
    console.log(name + " is absent");
    absent++;
});
event.on('attendanceSummary', () => {
    console.log("Total Present:", present);
    console.log("Total Absent:", absent);
});
event.emit('studentPresent', "Mayuri", 101, "JavaScript");
event.emit('studentAbsent', "abc");
event.emit('studentPresent', "tanishka", 102, "JavaScript");
event.emit('attendanceSummary');