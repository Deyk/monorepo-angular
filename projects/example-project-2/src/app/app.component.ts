import { Component } from '@angular/core';
import { PersonCardComponent } from 'example-library';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PersonCardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'example-project-2';
}
