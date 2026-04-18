import { User } from './user.js';
import { NoteBook } from './notebook.js';

export class Admin extends User {
  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    super(id, name, email, password, phone, age);
  }

  manageNotes(notebook: NoteBook): void {
    console.log("Admin is managing notes...");
    console.log(`Total notes: ${notebook.notes.length}`);
  }
}