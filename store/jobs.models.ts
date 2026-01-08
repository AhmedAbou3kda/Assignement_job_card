import { Job } from '../../../core/models/job.model';

export interface JobsFilters {
  keyword: string;
  location: string;
}

export interface JobsPagination {
  page: number;
  perPage: number;
  hasMore: boolean;
  loadingMore: boolean;
}

export interface JobsState {
  jobs: Job[];
  loading: boolean;
  error: string | null;

  filters: JobsFilters;
  pagination: JobsPagination;

  selectedJobId: string | null;

  savedJobIds: Record<string, boolean>;
  appliedJobIds: Record<string, boolean>;
}

export const initialJobsState: JobsState = {
  jobs: [],
  loading: false,
  error: null,

  filters: {
    keyword: '',
    location: '',
  },

  pagination: {
    page: 1,
    perPage: 11,
    hasMore: true,
    loadingMore: false,
  },

  selectedJobId: null,
  savedJobIds: {},
  appliedJobIds: {},
};
