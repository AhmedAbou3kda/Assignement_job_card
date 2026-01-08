import { Component, inject, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'job-form',
  standalone: true,
  imports: [MatDialogModule, DatePipe, ReactiveFormsModule],
  templateUrl: './job-form.component.html',
  styleUrls: ['./job-form.component.css']
})
export class JobFormComponent implements OnInit {
  fb = inject(FormBuilder);
  jobData: any;
  jobForm!: FormGroup;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
    this.jobData = data.data.jobData;
  }

  ngOnInit() {
    this.jobForm = this.fb.group({
      title: [this.jobData?.title || ''],
      location: [this.jobData?.location || ''],
      description: [this.jobData?.description || ''],
      created_at: [this.jobData?.created_at || '']
    });
  }

  applyJob() {
    console.log('Form Value:', this.jobForm.value);
    // هنا ممكن تضيف منطق إرسال الفورم للباك إند
  }
}
