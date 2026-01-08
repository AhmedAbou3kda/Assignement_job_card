import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { debounceTime, Subject } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { JobsApiService } from 'src/app/core/services/jobs-api.service';
import { Job } from 'src/app/core/models/job.model';
import { MatDialog } from '@angular/material/dialog';
import { JobDetailsComponent } from './job-details/job-details.component';
import { DatePipe, NgFor, NgForOf, NgIf } from '@angular/common';
import { LoadingComponent } from 'src/app/shared/loading.component';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { JobsRoutingModule } from "../../jobs-routing.module";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-test',
  standalone: true,
  imports: [DatePipe, NgForOf, FormsModule, LoadingComponent, NgIf, NgFor, MatMenuModule,
    MatIconModule, RouterLink,
    MatButtonModule, JobsRoutingModule],
  templateUrl: './test.component.html',
  styleUrls: ['./test.component.css']
})
export class TestComponent implements OnInit {

  data: Job[] = [];
  currentPage = 1;
  lastPage = 1;

  searchTerm = '';
  isLoading = false;

  private service = inject(JobsApiService);
  private dialog = inject(MatDialog);

  // Subject to debounce the search
  private searchSubject = new Subject<string>();

  ngOnInit(): void {
    // subscribe to debounce search
    this.searchSubject.pipe(
      debounceTime(500) // 500ms delay
    ).subscribe(value => {
      this.currentPage = 1;
      this.loadJobs();
    });

    this.loadJobs();
  }

  onSearchChange(value: string) {
    this.searchSubject.next(value);
  }

  loadJobs(): void {
    this.isLoading = true;

    this.service.getJobs(
      this.currentPage,
      11,
      this.searchTerm, // send search term
      this.searchTerm // use same input for location too
    )
      .pipe(finalize(() => this.isLoading = false))
      .subscribe({
        next: res => {
          this.data = res.data;
          this.currentPage = res.meta.current_page;
          this.lastPage = res.meta.last_page;
          console.log('API Response', res.data);
        },
        error: err => {
          console.error('API Error', err);
          this.data = [];
        }
      });
  }

  nextPage(): void {
    if (this.currentPage < this.lastPage && !this.isLoading) {
      this.currentPage++;
      this.loadJobs();
    }
  }

  prevPage(): void {
    if (this.currentPage > 1 && !this.isLoading) {
      this.currentPage--;
      this.loadJobs();
    }
  }

  openDetails(item: Job): void {
    this.dialog.open(JobDetailsComponent, {
      width: '550px',
      data: { data: { item } }
    });
  }

  logout(): void {
    // Implement logout logic here
  }
}
