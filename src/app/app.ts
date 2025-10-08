import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ParentComponentMaterialAngu } from './parent-component-material-angu/parent-component-material-angu';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ParentComponentMaterialAngu, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular_material');
}
