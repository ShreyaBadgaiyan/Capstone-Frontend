import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule, DecimalPipe, DatePipe } from '@angular/common';

// NG-Zorro imports
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTagModule } from 'ng-zorro-antd/tag';

@Component({
  selector: 'app-opdqueue',
  standalone: true,
  templateUrl: './opdqueue.html',
  styleUrls: ['./opdqueue.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,

    // Angular pipes
    DecimalPipe,
    DatePipe,

    // NG-Zorro
    NzCardModule,
    NzInputModule,
    NzButtonModule,
    NzDividerModule,
    NzTableModule,
    NzTagModule
  ]
})
export class Opdqueue {

  fb = inject(FormBuilder);

  form = this.fb.group({
    name: ['', Validators.required],
    age: [30, Validators.required],
    contact: [''],
    symptoms: [''],
    temperature: [0],
    pulse: [0],
    spo2: [0],
    systolic_bp: [0],
    diastolic_bp: [0],
  });

  submitting = false;
  lastPrediction: any = null;
  queue: any[] = [];

  submit() {
    this.submitting = true;

    setTimeout(() => {
      const value = this.form.value;
      const score = Math.random() * 100;

      const triage =
        score > 70 ? 'high' :
        score > 40 ? 'medium' :
        'low';

      const entry = {
        ...value,
        predicted_score: score,
        triage_level: triage,
        created_at: new Date()
      };

      this.lastPrediction = entry;
      this.queue.unshift(entry);

      this.submitting = false;
    }, 800);
  }
}
