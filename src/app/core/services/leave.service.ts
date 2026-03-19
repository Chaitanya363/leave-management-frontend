import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class LeaveService {
  private baseUrl = 'https://leave-management-backend-7z3o.onrender.com/api/leaves';

  constructor(private http: HttpClient) { }

  applyLeave(data: any) {
    return this.http.post(`${this.baseUrl}/apply`, data);
  }

  getMyLeaves() {
    return this.http.get(`${this.baseUrl}/my-leaves`);
  }

  getAllLeaves() {
    return this.http.get(`${this.baseUrl}/all`);
  }

  updateLeaveStatus(id: number, data: any) {
    return this.http.put(`${this.baseUrl}/status/${id}`, data);
  }

  exportLeaves() {
  return this.http.get(`${this.baseUrl}/export`, {
    responseType: 'blob'
  });
}

}