import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

export const recipeDetailGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const router = inject(Router);
  const recipeId = route.queryParamMap.get('recipeid');

  if (!recipeId) {
    return router.createUrlTree(['/recipes']); // redirect if missing
  }

  return true;

};
