import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzMessageService } from 'ng-zorro-antd/message';
import { Bill, BillingService } from '../services/bill';

@Component({
  selector: 'app-billing',
  standalone: true,
  templateUrl: './billing.html',
  styleUrls: ['./billing.css'],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    NzTableModule,
    NzButtonModule,
    NzModalModule,
    NzInputModule,
    NzFormModule,
    NzSelectModule
  ]
})
export class Billing implements OnInit {
  isVisible = false;
  bills: Bill[] = [];

  newBill: Bill = {
    bill_id: '',
    patient_name: '',
    service_type: '',
    total_amount: 0,
    status: 'Pending',
    date: new Date().toISOString().split('T')[0],
  };

  constructor(private billingService: BillingService, private message: NzMessageService) {}

  ngOnInit(): void {
    this.loadBills();
  }

  loadBills(): void {
    this.billingService.getBills().subscribe({
      next: (data) => (this.bills = data),
      error: () => this.message.error('Failed to load bills'),
    });
  }

  showModal(): void {
    this.isVisible = true;
  }

  handleOk(): void {
    if (this.newBill.bill_id && this.newBill.patient_name) {
      this.billingService.addBill(this.newBill).subscribe({
        next: (bill) => {
          this.bills.unshift(bill);
          this.message.success('Bill added successfully');
          this.isVisible = false;
          this.resetForm();
        },
        error: (err) => {
          console.error(err);
          this.message.error('Failed to add bill');
        },
      });
    }
  }

  handleCancel(): void {
    this.isVisible = false;
  }

  resetForm(): void {
    this.newBill = {
      bill_id: '',
      patient_name: '',
      service_type: '',
      total_amount: 0,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0],
    };
  }
}
