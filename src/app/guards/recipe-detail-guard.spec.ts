import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { recipeDetailGuard } from './recipe-detail-guard';

describe('recipeDetailGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => recipeDetailGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
