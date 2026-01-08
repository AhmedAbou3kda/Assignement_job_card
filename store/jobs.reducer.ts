import { createReducer, on } from '@ngrx/store';
import { initialJobsState } from './jobs.models';
import * as JobsActions from './jobs.actions';

export const jobsReducer = createReducer(
  initialJobsState,

  on(JobsActions.jobsPageEntered, (state) => ({
    ...state,
    error: null,
  })),

  on(JobsActions.loadJobs, (state, { page }) => ({
    ...state,
    loading: page === 1,
    pagination: {
      ...state.pagination,
      page,
      loadingMore: page > 1,
    },
    error: null,
  })),

  on(JobsActions.loadJobsSuccess, (state, { jobs, meta }) => {
    const isFirstPage = meta.currentPage === 1;
    const merged = isFirstPage ? jobs : [...state.jobs, ...jobs];
    const hasMore = meta.lastPage ? meta.currentPage < meta.lastPage : !!meta.nextPageUrl;

    return {
      ...state,
      jobs: merged,
      loading: false,
      pagination: {
        ...state.pagination,
        page: meta.currentPage,
        hasMore,
        loadingMore: false,
      },
    };
  }),

  on(JobsActions.loadJobsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    pagination: { ...state.pagination, loadingMore: false },
    error,
  })),

  on(JobsActions.loadMoreJobs, (state) => ({
    ...state,
    pagination: { ...state.pagination, loadingMore: true },
  })),

  on(JobsActions.setFilters, (state, { filters }) => ({
    ...state,
    filters: { ...state.filters, ...filters },
  })),

  on(JobsActions.clearFilters, (state) => ({
    ...state,
    filters: { keyword: '', location: '' },
  })),

  on(JobsActions.selectJob, (state, { jobId }) => ({
    ...state,
    selectedJobId: jobId,
  })),

  on(JobsActions.toggleSaveJob, (state, { jobId }) => {
    const next = { ...state.savedJobIds };
    if (next[jobId]) delete next[jobId];
    else next[jobId] = true;
    return { ...state, savedJobIds: next };
  }),

  on(JobsActions.markJobApplied, (state, { jobId }) => ({
    ...state,
    appliedJobIds: { ...state.appliedJobIds, [jobId]: true },
  }))
);
