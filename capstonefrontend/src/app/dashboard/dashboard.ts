import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// NG Zorro
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzButtonModule } from 'ng-zorro-antd/button';

// ApexCharts
import {
  NgApexchartsModule,
  ApexChart,
  ApexAxisChartSeries,
  ApexNonAxisChartSeries,
  ApexXAxis,
  ApexResponsive
} from 'ng-apexcharts';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
  imports: [
    CommonModule,

    // NG-ZORRO
    NzCardModule,
    NzTableModule,
    NzTagModule,
    NzGridModule,
    NzDividerModule,
    NzButtonModule,

    // ApexCharts
    NgApexchartsModule
  ]
})
export class Dashboard {
  // ----------------- INVENTORY -----------------
  items = [
    { name: 'Gloves', stock: 20, reorder: 30, expiry: '2025-04-10' },
    { name: 'Syringes', stock: 100, reorder: 50, expiry: '2026-01-15' },
    { name: 'Masks', stock: 10, reorder: 40, expiry: '2025-02-01' }
  ];

  // ----------------- BILLING -----------------
  billing = [
    { id: 1, patient: 'Amit', amount: 1200, status: 'paid' },
    { id: 2, patient: 'Riya', amount: 900, status: 'pending' },
    { id: 3, patient: 'Vikas', amount: 1500, status: 'paid' }
  ];

  // ----------------- DONUT CHART -----------------
  donutSeries: ApexNonAxisChartSeries = [65, 25, 10];

  donutChart: ApexChart = {
    type: 'donut',
    height: 300
  };

  donutLabels = ['In Stock', 'Low Stock', 'Expired'];

  donutResponsive: ApexResponsive[] = [
    {
      breakpoint: 480,
      options: {
        chart: { width: 240 },
        legend: { position: 'bottom' }
      }
    }
  ];

  // ----------------- BAR CHART (Missing properties FIXED) -----------------
  barSeries: ApexAxisChartSeries = [
    {
      name: 'Stock Level',
      data: [20, 100, 10]   // gloves, syringes, masks
    }
  ];

  barChart: ApexChart = {
    type: 'bar',
    height: 300,
  };

  barXAxis: ApexXAxis = {
    categories: ['Gloves', 'Syringes', 'Masks'],
  };

  // Total billing amount
totalBilling = 0;

// Total pending bills count
pendingBills = 0;
lowStock=0;

constructor() {
  this.calculateBillingStats();
}

// Compute billing stats
calculateBillingStats() {
  this.totalBilling = this.billing.reduce((sum, b) => sum + b.amount, 0);
  this.pendingBills = this.billing.filter(b => b.status === 'pending').length;
}
calculateInventoryStats() {
    this.lowStock = this.items.filter(i => i.stock < i.reorder).length;
  }
}
