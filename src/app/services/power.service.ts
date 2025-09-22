import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Power {
  id?: number;
  heroId: number;
  name: string;
  description?: string;
}

@Injectable({
  providedIn: 'root',
})
export class PowerService {
  private apiUrl = 'https://localhost:44393/api/Powers'; // tu backend

  constructor(private http: HttpClient) {}

  getAll(): Observable<Power[]> {
    return this.http.get<Power[]>(this.apiUrl);
  }

  getById(id: number): Observable<Power> {
    return this.http.get<Power>(`${this.apiUrl}/${id}`);
  }

  create(power: Power): Observable<any> {
    return this.http.post(this.apiUrl, power);
  }

  update(id: number, power: Power): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, power);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
