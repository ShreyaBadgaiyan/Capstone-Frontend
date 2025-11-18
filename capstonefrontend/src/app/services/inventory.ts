import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface InventoryItem {
  name: string;
  category: string;
  stockQty: number;
  reorderLevel: number;
  expiryDate: string | null;
  status: string;
}

@Injectable({ providedIn: 'root' })
export class InventoryService {
  private apiUrl = 'http://127.0.0.1:8000/api/items/';

  constructor(private http: HttpClient) {}

  // ✅ Fetch items and convert backend snake_case to frontend camelCase
  getItems(): Observable<InventoryItem[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(items =>
        items.map(item => ({
          name: item.item_name,
          category: item.category,
          stockQty: item.stock_qty,
          reorderLevel: item.reorder_level,
          expiryDate: item.expiry_date,
          status: item.status
        }))
      )
    );
  }

  // ✅ Before sending to backend, convert camelCase → snake_case
  addItem(item: InventoryItem): Observable<InventoryItem> {
    const payload = {
      item_name: item.name,
      category: item.category,
      stock_qty: item.stockQty,
      reorder_level: item.reorderLevel,
      expiry_date: item.expiryDate,
      status: item.status
    };

    return this.http.post<any>(this.apiUrl, payload).pipe(
      map(saved => ({
        name: saved.item_name,
        category: saved.category,
        stockQty: saved.stock_qty,
        reorderLevel: saved.reorder_level,
        expiryDate: saved.expiry_date,
        status: saved.status
      }))
    );
  }
}
