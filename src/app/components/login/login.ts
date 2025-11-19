import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-login',
  templateUrl: './login.html',
  styles: [`.center{display:flex;flex-direction:column;align-items:center;margin-top:60px}`]
})
export class LoginComponent {
  constructor(private router: Router) {}
  enter(){ this.router.navigate(['/dashboard']); }
}

