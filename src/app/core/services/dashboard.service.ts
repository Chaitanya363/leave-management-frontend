import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private baseUrl = 'https://leave-management-backend-7z3o.onrender.com/api/dashboard';

  constructor(private http: HttpClient) {}

  // getStats() {
  //   return this.http.get(`${this.baseUrl}/stats`);
  // }
  getStats() {
  return this.http.get(`${this.baseUrl}/stats`, {
    headers: {
      'Cache-Control': 'no-cache'
    }
  });
}
}