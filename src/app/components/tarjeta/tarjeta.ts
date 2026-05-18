import { Component, Input, output } from '@angular/core';

@Component({
  selector: 'app-tarjeta',
  standalone: true,
  imports: [],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css'
})
export class Tarjeta {
  // Estos campos recibirán información del componente padre
  @Input() titulo: string = 'Título por defecto';
  @Input() contenido: string = 'Contenido por defecto';
  @Input() boton: string = 'Aceptar';

  myVarOutput = output<number>();
  contador :number = 0;
  
  seleccionarTarjeta() {
    this.contador+=1;
    this.myVarOutput.emit(this.contador);
    console.log("Presionaste sobre la tarjeta");
  }
}