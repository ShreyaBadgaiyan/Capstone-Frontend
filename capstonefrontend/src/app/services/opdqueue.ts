import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PatientPayload {
  name: string;
  age: number;
  contact?: string;
  symptoms?: string;
  temperature?: number;
  pulse?: number;
  spo2?: number;
  systolic_bp?: number;
  diastolic_bp?: number;
}

@Injectable({ providedIn: 'root' })
export class OpdService {
  private base = 'http://127.0.0.1:8000/api/'; // adjust if needed

  constructor(private http: HttpClient) {}

  predictPatient(payload: PatientPayload): Observable<any> {
    return this.http.post(`${this.base}/predict/`, payload);
  }

  getQueue(): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/queue/`);
  }
}
