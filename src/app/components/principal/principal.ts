import { Component } from '@angular/core';
import { Tarjeta } from '../tarjeta/tarjeta'; // Importar el hijo

@Component({
  selector: 'app-principal',
  standalone: true,
  imports: [Tarjeta], // Registrar el hijo aquí
  templateUrl: './principal.html',
  styleUrl: './principal.css'
})
export class Principal {
  // Creamos los objetos de datos como hizo el maestro (image_9564df.png)
  miTarjeta1 = {
    titulo: 'Título desde Obj',
    contenido: 'Este es el contenido de texto de la tarjeta desde objeto',
    boton: 'Aceptar Obj'
  };

  miTarjeta2 = {
    titulo: 'Título desde Obj2',
    contenido: 'Este es el contenido de texto de la tarjeta desde objeto2',
    boton: 'Aceptar Obj2'
  };

  eventoRecibido(valor: number) {
    console.log('Evento recibido en Principal:', valor);
  }
}