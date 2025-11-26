import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';
import { ContadorService } from '../contador/contador.service';

@Component({
  selector: 'app-componente-y',
  imports: [
    RouterLink
  ],
  templateUrl: './componente-y.component.html',
  styleUrl: './componente-y.component.css',
})
export class ComponenteYComponent {
  valor = 0;
  constructor(private contador: ContadorService) {
    this.contador.valor$.subscribe(v => this.valor = v);
  }
}
