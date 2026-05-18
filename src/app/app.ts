import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MiHola } from './components/mi-hola/mi-hola'; 
import { Principal } from './components/principal/principal';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet, 
    MiHola,
    Principal  
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'previoionic';
}