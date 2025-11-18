import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router';

import { HttpClientModule } from '@angular/common/http';

// NG-Zorro modules
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule, NzIconService } from 'ng-zorro-antd/icon';

// Icons
import {
  TeamOutline,
  CreditCardOutline,
  HomeOutline,
  UserAddOutline,
  AppstoreOutline,
  BarChartOutline,
  MenuFoldOutline,
  MenuUnfoldOutline,
  SettingOutline,
  DashboardOutline,
  QuestionCircleOutline,
  ProfileOutline,
  FileDoneOutline,
  ShoppingCartOutline
} from '@ant-design/icons-angular/icons';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [
    CommonModule,
    HttpClientModule,
    RouterModule,        // ✅ FIXED: Router directives available now
    RouterOutlet,
    NzLayoutModule,
    NzMenuModule,
    NzButtonModule,
    NzIconModule
  ]
})
export class App {
  title = signal('capstonefrontend');
  isCollapsed = false;

  constructor(private iconService: NzIconService) {
    this.iconService.addIcon(
      DashboardOutline,
      TeamOutline,
      CreditCardOutline,
      HomeOutline,
      UserAddOutline,
      AppstoreOutline,
      BarChartOutline,
      MenuFoldOutline,
      MenuUnfoldOutline,
      SettingOutline,
      QuestionCircleOutline,
      ProfileOutline,
      FileDoneOutline,
      ShoppingCartOutline
    );
  }

  toggleCollapsed(): void {
    this.isCollapsed = !this.isCollapsed;
  }

  onCollapse(value: boolean): void {
    this.isCollapsed = value;
  }
}
