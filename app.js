const notes = require('./notes.js');

notes.addNote('Shopping List', 'Buy milk, eggs, and bread');
notes.addNote('Workout Plan', 'Run 5km and do strength training');
console.log("All notes added successfully");
notes.listNotes();
notes.removeNote('Shopping List');
console.log("Shopping List note removed successfully");
notes.listNotes();