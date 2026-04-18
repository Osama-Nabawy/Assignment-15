import { Note } from './note.js';

export class NoteBook {
  public name: string;
  public notes: Note[] = []; // Composition

  constructor(name: string) {
    this.name = name;
  }

  addNote(note: Note): void {
    this.notes.push(note);
  }

  removeNote(noteId: number): void {
    this.notes = this.notes.filter(n => n.id !== noteId);
  }
}