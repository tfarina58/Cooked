import { Routes } from '@angular/router';
import { AboutComponent } from './pages/about/about';
import { DiscoverComponent } from './pages/discover/discover';
import { HomeComponent } from './pages/home/home';
import { IngredientSearchComponent } from './pages/ingredient-search/ingredient-search';
import { LoginComponent } from './pages/login/login';
import { ProfileComponent } from './pages/profile/profile';
import { RecipeDetailComponent } from './pages/recipe-detail/recipe-detail';
import { RecipesComponent } from './pages/recipes/recipes';
import { RegisterComponent } from './pages/register/register';
import { NotFoundComponent } from './pages/not-found/not-found';

import { recipeDetailGuard } from './guards/recipe-detail-guard';

export const routes: Routes = [
    { path: 'about', component: AboutComponent },
    { path: 'discover', component: DiscoverComponent },
    { path: '', component: HomeComponent },
    { path: 'ingredient-search', component: IngredientSearchComponent },
    { path: 'login', component: LoginComponent },
    { path: 'profile', component: ProfileComponent },
    { 
        path: 'recipes',
        children: [
            { path: '', component: RecipesComponent },
            { path: 'recipe-detail', component: RecipeDetailComponent, canActivate: [recipeDetailGuard] }
        ]
    },
    { path: 'register', component: RegisterComponent },
    { path: '404', component: NotFoundComponent },
    { path: '**', component: NotFoundComponent }
];
