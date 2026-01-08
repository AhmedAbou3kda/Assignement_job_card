import { createFeatureSelector, createSelector } from '@ngrx/store';
import { JobsState } from './jobs.models';

export const selectJobsState = createFeatureSelector<JobsState>('jobs');

export const selectAllJobs = createSelector(selectJobsState, (s) => s.jobs);
export const selectLoading = createSelector(selectJobsState, (s) => s.loading);
export const selectError = createSelector(selectJobsState, (s) => s.error);
export const selectFilters = createSelector(selectJobsState, (s) => s.filters);
export const selectPagination = createSelector(selectJobsState, (s) => s.pagination);

export const selectSelectedJobId = createSelector(selectJobsState, (s) => s.selectedJobId);
export const selectSavedJobIds = createSelector(selectJobsState, (s) => s.savedJobIds);
export const selectAppliedJobIds = createSelector(selectJobsState, (s) => s.appliedJobIds);

export const selectFilteredJobs = createSelector(
  selectAllJobs,
  selectFilters,
  (jobs, filters) => {
    const kw = filters.keyword.trim().toLowerCase();
    const loc = filters.location.trim().toLowerCase();

    return jobs.filter((j) => {
      const titleMatch = !kw || j.title.toLowerCase().includes(kw);
      const locMatch = !loc || j.location.toLowerCase().includes(loc);
      return titleMatch && locMatch;
    });
  }
);

export const selectSelectedJob = createSelector(
  selectAllJobs,
  selectSelectedJobId,
  (jobs, id) => jobs.find((j) => j.id === id) ?? null
);

export const selectIsJobSaved = (jobId: string) =>
  createSelector(selectSavedJobIds, (saved) => !!saved[jobId]);

export const selectIsJobApplied = (jobId: string) =>
  createSelector(selectAppliedJobIds, (applied) => !!applied[jobId]);
