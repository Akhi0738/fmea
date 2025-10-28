import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

interface Item {
  id?: number;  // Make id optional
  cost_component: string;
  potential_failure_mode: string;
  potential_failure_causes: string;
  failure_effect: string;
  category: string;
  remarks: string;
  tool: string;
  current_controls: string;
  risk_priority_number: number;
  severity: number;
  occurrence_score: number;
  detection_score: number;
  detection_parameter1: string;
}

@Injectable({
  providedIn: 'root'
})
export class ItemService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getItems(): Observable<Item[]> {
    return this.http.get<Item[]>(this.apiUrl);
  }

  addItem(item: Item): Observable<Item> {
    return this.http.post<Item>(this.apiUrl, item);
  }

  updateItem(id: number, item: Item): Observable<Item> {
    return this.http.put<Item>(`${this.apiUrl}/${id}`, item);
  }

  deleteItem(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getMonthlyRPNData(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/monthly_data`)
  }
}
