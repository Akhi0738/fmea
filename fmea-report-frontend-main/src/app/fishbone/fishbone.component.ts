import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-fishbone',
  templateUrl: './fishbone.component.html',
  styleUrls: ['./fishbone.component.css']
})
export class FishboneComponent implements OnInit {
  selectedFile!: File;
  imageUrl: string | null = null;
  hasUploaded: boolean = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadLatestImage();
  }

  loadLatestImage() {
    this.http.get<any[]>('http://localhost:5000/fishbones').subscribe(res => {
      if (res.length > 0) {
        const latest = res[res.length - 1];
        this.imageUrl = 'http://localhost:5000' + latest.url;
        this.hasUploaded = true;
      }
    });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  onUpload() {
    const formData = new FormData();
    formData.append('file', this.selectedFile);
    formData.append('title', 'Fishbone Diagram');

    this.http.post<{ image_url: string }>('http://localhost:5000/upload_fishbone', formData).subscribe(
      res => {
        this.imageUrl = 'http://localhost:5000' + res.image_url;
        this.hasUploaded = true;
      },
      err => {
        console.error('Upload failed:', err);
      }
    );
  }
}
