import { Component } from '@angular/core';
import { MensajesService } from '../mensajes/mensajes.service';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-componente-b',
  imports: [
    RouterLink
  ],
  templateUrl: './componente-b.component.html',
  styleUrl: './componente-b.component.css',
})
export class ComponenteBComponent {
  mensaje: string = '';
  constructor(private mensajes: MensajesService) {
    this.mensajes.mensaje$.subscribe(msg => this.mensaje = msg);
  }
}
