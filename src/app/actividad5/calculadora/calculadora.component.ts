import { Component } from '@angular/core';
import { CalculadoraService } from './calculadora.service';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-calculadora',
  imports: [
    FormsModule
  ],
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css',
})

export class CalculadoraComponent {
  a = 0; b = 0; resultado = 0;
  constructor(private calc: CalculadoraService) {}
  sumar() { this.resultado = this.calc.sumar(this.a, this.b); }
  restar() { this.resultado = this.calc.restar(this.a, this.b); }
}
