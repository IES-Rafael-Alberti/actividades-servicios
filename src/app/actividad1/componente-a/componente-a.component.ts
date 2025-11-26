import { Component } from '@angular/core';
import { MensajesService } from '../mensajes/mensajes.service';
import {FormsModule} from '@angular/forms';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-componente-a',
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './componente-a.component.html',
  styleUrl: './componente-a.component.css',
})
export class ComponenteAComponent {
  nuevoMensaje = '';
  constructor(private mensajes: MensajesService) {}
  enviarMensaje() {
    this.mensajes.setMensaje(this.nuevoMensaje);
  }
}

