import { Component } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { Catalog } from '../../components/catalog/catalog';

@Component({
  selector: 'app-home-page',
  imports: [Hero, Catalog],
  template: '<app-hero></app-hero><app-catalog></app-catalog>',
})
export class HomePage {}
