// Es el componente raíz o "padre". 
// Define la lógica principal de la primera vista que carga la aplicación. 
// Contiene la clase del componente y los metadatos.

import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = 'Tarea M1-U1 | ¡Conociendo Angular!';
  protected name = signal('Gastón');
  protected lastName = signal('Términe');

  cambiarNombre() {
    this.name.set('Midu');
    this.lastName.set('Dev');
  }
}