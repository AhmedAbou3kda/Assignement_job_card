import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { JobsRoutingModule } from './jobs-routing.module';

import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { jobsReducer } from './store/jobs.reducer';
import { JobsEffects } from './store/jobs.effects';

import { SeeMoreDirective } from '../../shared/directives/see-more.directive';

@NgModule({
  declarations: [
    SeeMoreDirective,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    JobsRoutingModule,
    StoreModule.forFeature('jobs', jobsReducer),
    EffectsModule.forFeature([JobsEffects]),
  ],
})
export class JobsModule { }
