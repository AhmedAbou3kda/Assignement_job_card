import { DatePipe } from '@angular/common';
import { Component, inject, Inject } from '@angular/core';
import { MatDialog, MAT_DIALOG_DATA, MatDialogClose, MatDialogModule } from '@angular/material/dialog';
import { JobApplyFormComponent } from '../job-apply-form/job-apply-form.component';

@Component({
  selector: 'job-details',
  standalone: true,
  imports: [MatDialogModule, DatePipe, MatDialogClose],
  templateUrl: './job-details.component.html',
  styleUrl: './job-details.component.css'
})
export class JobDetailsComponent {
  jobData: any
  dialog = inject(MatDialog);

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
    this.jobData = data.data.item;
  }

  apply(): void {
    this.dialog.closeAll();
    {
      this.dialog.open(JobApplyFormComponent, {
        width: '550px',
        data: {
          data: {
            jobData: this.jobData
          }
        }
      });
    }
  }
}
