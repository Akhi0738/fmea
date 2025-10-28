import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FilenameService {
  private filename!: string ;

  constructor() { }

  setFilename(filename: string) {
    this.filename = filename;
  }

  getFilename(): string {
    return this.filename;
  }
}
