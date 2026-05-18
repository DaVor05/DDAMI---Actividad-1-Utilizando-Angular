import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mi-hola',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './mi-hola.html',
  styleUrl: './mi-hola.css' // O .scss según tu proyecto
})
export class MiHola {
  nombre: string = '';

  aceptar() {
    console.log('Nombre guardado:', this.nombre);
  }
}