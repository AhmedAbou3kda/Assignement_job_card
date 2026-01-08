import { Component, EventEmitter, Inject, Input, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { delay, of } from 'rxjs';

import { Job } from '../../../../../core/models/job.model';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
// import { ToastService } from '../../../../core/services/toast.service';

@Component({
  selector: 'app-job-apply-form',
  templateUrl: './job-apply-form.component.html',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
})
export class JobApplyFormComponent {

  private fb = inject(FormBuilder);
  // private toast = inject(ToastService);

  maxFileSize = 3 * 1024 * 1024;
  loading = false;
  jobData: any;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
    this.jobData = data.data.jobData;

  }
  ngOnInit() {
    this.form.patchValue({
      name: this.jobData?.title || '',
      email: this.jobData?.page?.work_space_meta_data?.company_email || '',
      phone: this.jobData?.page?.telephone || '',
      country: this.jobData?.page?.location?.address_line_one || '',
      education: this.jobData?.education || '',
      currentPosition: this.jobData?.page?.location?.address_line_one || '',
      company: this.jobData?.page?.name || '',
      coverLetter: this.jobData?.cover || '',
    });
  }


  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    country: ['', Validators.required],
    education: ['', Validators.required],
    currentPosition: ['', Validators.required],
    company: ['', Validators.required],
    coverLetter: ['', Validators.required],
    cv: [null as File | null, Validators.required],
  });

  get f() {
    return this.form.controls;
  }

  onFileSelected(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;

    if (!file) {
      this.form.patchValue({ cv: null });
      return;
    }

    const isValidType = /pdf|msword|officedocument/.test(file.type);
    if (!isValidType) {
      this.form.setErrors({ invalidFileType: true });
      this.form.patchValue({ cv: null });
      return;
    }

    if (file.size > this.maxFileSize) {
      this.form.setErrors({ fileTooLarge: true });
      this.form.patchValue({ cv: null });
      return;
    }

    this.form.setErrors(null);
    this.form.patchValue({ cv: file });
  }

  submit() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    this.loading = true;

    of(true).pipe(delay(900)).subscribe(() => {
      this.loading = false;
      // this.toast.success('Application submitted successfully!');
      // this.submitted.emit();
    });
  }
}
