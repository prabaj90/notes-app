// store notes in a JSON file

const fs = require('fs');

const loadNotes = () =>{
    const dataBuffer = fs.readFileSync('notes.json');
    const dataString = dataBuffer.toString();
    return JSON.parse(dataString);
};

const saveNotes = (notes) =>{
    const data = JSON.stringify(notes);
    fs.writeFileSync('notes.json', data);    
};

const addNote = (title, body) =>{
    const notes = loadNotes();
    const duplicateNote = notes.find(note => note.title === title);
    if(duplicateNote){
        console.log('Note already exists');
        return;
    }
    notes.push({title, body});
    saveNotes(notes);
    console.log('Note added successfully');
};

const removeNote = (title) =>{
    const notes = loadNotes();
    const filteredNotes = notes.filter(note => note.title !== title);

    saveNotes(filteredNotes);
    console.log('Note removed successfully');
};

const listNotes = () =>{
    const notes = loadNotes();
    console.log(notes);
};

module.exports = {
    addNote, 
    removeNote,
    listNotes
};