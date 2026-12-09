const EventEmitter = require('events');
const event = new EventEmitter();

// Exam Started
event.on('examStarted', () => {
    console.log("Examination Started");
});

// Answer Submitted
event.on('answerSubmitted', (roll, answer) => {
    console.log("Roll Number:", roll);
    console.log("Answer Submitted:", answer);
});

// Time Warning
event.on('timeWarning', () => {
    console.log("Warning! Only 5 minutes remaining");
});

// Exam Completed
event.on('examCompleted', () => {
    console.log("Examination Completed");
});

// Exam Submitted
event.on('examSubmitted', (roll) => {
    console.log("Student", roll, "has submitted the examination");
});

// Trigger Events
event.emit('examStarted');
event.emit('answerSubmitted', 101, "JavaScript is a programming language");
event.emit('timeWarning');
event.emit('examCompleted');
event.emit('examSubmitted', 101);