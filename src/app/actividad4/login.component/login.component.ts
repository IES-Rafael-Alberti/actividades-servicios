import { Component } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-login.component',
  imports: [
    NgIf
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})

export class LoginComponent {
  loggedIn = false;
  constructor(private auth: AuthService) {
    this.auth.isLoggedIn$.subscribe(x => this.loggedIn = x);
  }
  login() { this.auth.login(); }
  logout() { this.auth.logout(); }
}
