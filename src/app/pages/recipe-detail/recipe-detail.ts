import { Component } from '@angular/core';
import { Router, ActivatedRoute  } from '@angular/router';

@Component({
  selector: 'app-recipe-detail',
  imports: [],
  templateUrl: './recipe-detail.html',
  styleUrl: './recipe-detail.scss',
})
export class RecipeDetailComponent {
  recipeId: string | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.recipeId = this.route.snapshot.queryParamMap.get('recipeid');
  }
}
