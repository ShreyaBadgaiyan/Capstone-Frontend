import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Bill {
  bill_id: string;
  patient_name: string;
  service_type: string;
  total_amount: number;
  status: string;
  date: string;
}

@Injectable({ providedIn: 'root' })
export class BillingService {
  private apiUrl = 'http://127.0.0.1:8000/api/bills/';

  constructor(private http: HttpClient) {}

  getBills(): Observable<Bill[]> {
    return this.http.get<Bill[]>(this.apiUrl);
  }

  addBill(bill: Bill): Observable<Bill> {
    return this.http.post<Bill>(this.apiUrl, bill);
  }
}
