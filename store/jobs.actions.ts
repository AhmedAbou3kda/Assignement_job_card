import { createAction, props } from '@ngrx/store';
import { Job } from '../../../core/models/job.model';
import { JobsFilters } from './jobs.models';

export const jobsPageEntered = createAction('[Jobs Page] Entered');

export const loadJobs = createAction('[Jobs API] Load Jobs', props<{ page: number }>());
export const loadJobsSuccess = createAction(
  '[Jobs API] Load Jobs Success',
  props<{ jobs: Job[]; meta: { currentPage: number; lastPage: number | null; nextPageUrl: string | null } }>()
);
export const loadJobsFailure = createAction('[Jobs API] Load Jobs Failure', props<{ error: string }>());

export const loadMoreJobs = createAction('[Jobs Page] Load More');

export const setFilters = createAction('[Jobs Page] Set Filters', props<{ filters: Partial<JobsFilters> }>());
export const clearFilters = createAction('[Jobs Page] Clear Filters');

export const selectJob = createAction('[Jobs Page] Select Job', props<{ jobId: string | null }>());

export const toggleSaveJob = createAction('[Jobs Page] Toggle Save Job', props<{ jobId: string }>());
export const markJobApplied = createAction('[Jobs Page] Mark Job Applied', props<{ jobId: string }>());
