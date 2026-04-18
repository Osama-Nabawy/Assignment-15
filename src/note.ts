import { User } from './user.js';

export class Note {
  public id: number;
  public title: string;
  public content: string;
  public user: User; // Association

  constructor(id: number, title: string, content: string, user: User) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.user = user;
  }

  preview(): string {
    return this.content.substring(0, 20) + "...";
  }
}