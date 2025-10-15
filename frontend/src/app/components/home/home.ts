import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AppCard } from '../../ui/app-card/app-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, AppCard],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  constructor(private router: Router) {}

  goTo(path:string){
    this.router.navigate([path]);
  }

}
