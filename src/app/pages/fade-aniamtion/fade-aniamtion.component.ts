import { animate, style, transition, trigger } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-fade-aniamtion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fade-aniamtion.component.html',
  styleUrl: './fade-aniamtion.component.css',
  animations: [
    trigger('fadeAnimation', [
      // when element enters the DOM
      transition(':enter', [
        style({ opacity: 0 }),
        animate('400ms ease-in', style({ opacity: 1 })),
      ]),

      // when element leaves the DOM
      transition(':leave', [animate('400ms ease-out', style({ opacity: 0 }))]),
    ]),
  ],
})
export class FadeAniamtionComponent {
  isVisible: boolean = false;

  toggle() {
    this.isVisible = !this.isVisible;
  }
}
