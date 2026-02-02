import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FadeAniamtionComponent } from './pages/fade-aniamtion/fade-aniamtion.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FadeAniamtionComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'animation';
}
