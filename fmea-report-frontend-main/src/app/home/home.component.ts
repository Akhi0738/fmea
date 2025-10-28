// import { Component } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { FilenameService } from '../filename.service';

// @Component({
//   selector: 'app-home',
//   templateUrl: './home.component.html',
//   styleUrls: ['./home.component.css']
// })
// export class HomeComponent {

//   selectedFile!: File;

//   constructor(private http: HttpClient, private filenameService: FilenameService) { }

//   onFileSelected(event: any) {
//     this.selectedFile = event.target.files[0];
//   }

//   onUpload() {
//     if (!this.selectedFile) {
//       console.error('No file selected');
//       return;
//     }

//     const formData: FormData = new FormData();
//     formData.append('file', this.selectedFile, this.selectedFile.name);

//     this.http.post<any>('http://localhost:5000/api/upload', formData)
//       .subscribe(response => {
//         console.log(response); // Log response from the backend
//         this.filenameService.setFilename(response.filename); // Set filename in service
//         // Handle response as needed
//       }, error => {
//         console.error('Error uploading file:', error);
//         // Handle error as needed
//       });
//   }
// }

import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
 

  constructor() {}

  ngOnInit() {
   
  }
  
}

