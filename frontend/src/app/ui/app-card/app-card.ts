import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app-card.html',
  styleUrl: './app-card.css'
})
export class AppCard {

  @Input() hoverColor: string = 'var(--accent)';

}
