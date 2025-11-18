import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzMessageService } from 'ng-zorro-antd/message';
import { InventoryItem, InventoryService } from '../services/inventory';
import { timeout } from 'rxjs';
import { time } from 'console';


@Component({
  selector: 'app-inventory',
  standalone: true,
  templateUrl: './inventory.html',
  styleUrls: ['./inventory.css'],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    NzTableModule,
    NzButtonModule,
    NzModalModule,
    NzInputModule,
    NzFormModule,
    NzDatePickerModule,
    NzSelectModule,
    NzTagModule
  ]
})
export class Inventory implements OnInit {
  isVisible = false;
  inventoryList: InventoryItem[] = [];

  newItem: InventoryItem = {
    name: '',
    category: '',
    stockQty: 0,
    reorderLevel: 0,
    expiryDate: null,
    status: 'Available'
  };

  constructor(private inventoryService: InventoryService, private message: NzMessageService) {}

  ngOnInit(): void {
    
    this.loadItems();
  }

  // Fetch all inventory items from backend
  loadItems(): void {
    this.inventoryService.getItems().subscribe({
      next: (data: InventoryItem[]) => {
        this.inventoryList = data;
      },
      error: (err: any) => {
        console.error(err);
        this.message.error('Failed to load inventory items');
      }
    });
  }

  showModal(): void {
    this.isVisible = true;
  }

  handleOk(): void {
    if (!this.newItem.name.trim() || !this.newItem.category.trim()) {
      this.message.error('Please fill all required fields');
      return;
    }

    // Send POST request to backend
    this.inventoryService.addItem(this.newItem).subscribe({
      next: (item: InventoryItem) => {
        this.inventoryList.push(item);
        this.message.success('Item added successfully');
        this.resetForm();
        this.isVisible = false;
      },
      error: (err: any) => {
        console.error(err);
        this.message.error('Failed to add item');
      }
    });
  }

  handleCancel(): void {
    this.isVisible = false;
  }

  resetForm(): void {
    this.newItem = {
      name: '',
      category: '',
      stockQty: 0,
      reorderLevel: 0,
      expiryDate: null,
      status: 'Available'
    };
  }
}
