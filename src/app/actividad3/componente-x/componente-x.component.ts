import { Component } from '@angular/core';
import { ContadorService } from '../contador/contador.service';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-componente-x',
  imports: [
    RouterLink
  ],
  templateUrl: './componente-x.component.html',
  styleUrl: './componente-x.component.css',
})
export class ComponenteXComponent {
  valor = 0;
  constructor(private contador: ContadorService) {
    this.contador.valor$.subscribe((v: number) => this.valor = v);
  }
  incrementar() { this.contador.incrementar(); }
  decrementar() { this.contador.decrementar(); }
}
