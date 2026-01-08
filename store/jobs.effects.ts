import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { catchError, map, of, switchMap, withLatestFrom } from 'rxjs';

import { JobsApiService } from '../../../core/services/jobs-api.service';
import * as JobsActions from './jobs.actions';
import { selectPagination } from './jobs.selectors';

@Injectable()
export class JobsEffects {
  constructor(private actions$: Actions, private api: JobsApiService, private store: Store) { }

  init$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JobsActions.jobsPageEntered),
      map(() => JobsActions.loadJobs({ page: 1 }))
    )
  );

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JobsActions.loadJobs),
      switchMap(({ page }) =>
        this.api.getJobs(page).pipe(
          map(({ jobs, meta }) => JobsActions.loadJobsSuccess({ jobs, meta })),
          catchError((err) =>
            of(
              JobsActions.loadJobsFailure({
                error: err?.message ?? 'Failed to load jobs',
              })
            )
          )
        )
      )
    )
  );

  loadMore$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JobsActions.loadMoreJobs),
      withLatestFrom(this.store.select(selectPagination)),
      map(([_, pag]) => JobsActions.loadJobs({ page: pag.page + 1 }))
    )
  );
}
